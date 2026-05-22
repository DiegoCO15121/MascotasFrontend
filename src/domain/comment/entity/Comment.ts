export interface Comment {
    id: string,
    userId: string,
    
    content: string,
    profileImageUrl: string,
    userName: string,
    childrenCount: number,
    
    createdAt: Date
}