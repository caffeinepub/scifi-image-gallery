import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Image {
    id: string;
    title: string;
    blob: ExternalBlob;
    timestamp: Time;
    uploader?: string;
}
export type Time = bigint;
export interface backendInterface {
    addImage(title: string, blob: ExternalBlob, uploader: string | null): Promise<string>;
    deleteImage(id: string): Promise<void>;
    getImage(id: string): Promise<Image>;
    getImages(): Promise<Array<Image>>;
}
