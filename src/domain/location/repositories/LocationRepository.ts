export interface locationRepository {
  getByUserId(userId: string): Promise<Location>;
  update(location: Location): Promise<void>;
}
