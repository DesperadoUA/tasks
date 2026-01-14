export declare enum TaskStatus {
    PENDING = "pending",
    ACTIVE = "active",
    COMPLETED = "completed",
    FAILED = "failed"
}
export declare class Task {
    id: number;
    postType: string;
    postId: number;
    url: string;
    scheduledAt: Date;
    status: TaskStatus;
    executedAt: Date | null;
    errorMessage: string | null;
    createdAt: Date;
    updatedAt: Date;
}
