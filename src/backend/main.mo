import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";

actor {
  // Use Blob Storage Mixin
  include MixinStorage();

  // Image metadata type
  type Image = {
    id : Text;
    title : Text;
    blob : Storage.ExternalBlob;
    uploader : ?Text;
    timestamp : Time.Time;
  };

  // Map from image ID to image data
  let images = Map.empty<Text, Image>();

  module Image {
    // Compare function for sorting by timestamp (newest first)
    public func compare(image1 : Image, image2 : Image) : Order.Order {
      Int.compare(image2.timestamp, image1.timestamp);
    };
  };

  // Add new image metadata
  public shared ({ caller }) func addImage(title : Text, blob : Storage.ExternalBlob, uploader : ?Text) : async Text {
    let timestamp = Time.now();
    let id = title.concat(timestamp.toText());
    let image : Image = {
      id;
      title;
      blob;
      uploader;
      timestamp;
    };
    images.add(id, image);
    id;
  };

  // Get all images sorted by newest first
  public query ({ caller }) func getImages() : async [Image] {
    images.values().toArray().sort(); // uses Image.compare implicitly
  };

  public query ({ caller }) func getImage(id : Text) : async Image {
    switch (images.get(id)) {
      case (null) { Runtime.trap("Image not found") };
      case (?image) { image };
    };
  };

  public shared ({ caller }) func deleteImage(id : Text) : async () {
    if (not images.containsKey(id)) { Runtime.trap("Image not found") };
    images.remove(id);
  };
};
