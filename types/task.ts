export interface Task {
  id: number;
  title: string;

  category:
    | "عمل"
    | "دراسة"
    | "شخصي";

  priority:
    | "عالية"
    | "متوسطة"
    | "منخفضة";

  completed: boolean;

  createdAt: string;
}