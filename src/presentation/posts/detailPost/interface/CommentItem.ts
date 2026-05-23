export interface CommentItem {
  id: string;

  parentId: string | null;

  content: string;

  userName: string;

  profileImageUrl: string ;

  createdAt: Date;

  childrenCount: number;

  depth: number;

  expanded: boolean;

  userId: string;
}
