export type LocationMode = "gps" | "postalCode" | "adminRegion";

export abstract class LocationInput {
  abstract readonly type: LocationMode;
  abstract toQueryParams(): URLSearchParams;
  abstract isValid(): boolean;
}

export class GpsLocation extends LocationInput {
  readonly type = "gps" as const;
  readonly lat?: number;
  readonly lon?: number;

  constructor(lat?: number, lon?: number) {
    super();
    this.lat = lat;
    this.lon = lon;
  }

  isValid() {
    return (
      typeof this.lat === "number" &&
      typeof this.lon === "number" &&
      this.lat >= -90 &&
      this.lat <= 90 &&
      this.lon >= -180 &&
      this.lon <= 180
    );
  }

  toQueryParams() {
    const p = new URLSearchParams();
    if (typeof this.lat === "number") p.set("lat", String(this.lat));
    if (typeof this.lon === "number") p.set("lon", String(this.lon));
    return p;
  }
}

export class PostalCodeLocation extends LocationInput {
  readonly type = "postalCode" as const;
  readonly postalCode: string;

  constructor(postalCode: string) {
    super();
    this.postalCode = postalCode;
  }

  isValid() {
    return this.postalCode.trim().length > 0;
  }

  toQueryParams() {
    const p = new URLSearchParams();
    p.set("postalCode", this.postalCode.trim());
    return p;
  }
}

export class AdminRegionLocation extends LocationInput {
  readonly type = "adminRegion" as const;
  readonly adminRegion: string;

  constructor(adminRegion: string) {
    super();
    this.adminRegion = adminRegion;
  }

  isValid() {
    return this.adminRegion.trim().length > 0;
  }

  toQueryParams() {
    const p = new URLSearchParams();
    p.set("adminRegion", this.adminRegion.trim());
    return p;
  }
}
