export interface IAccountUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: "user" | "admin";
  active: boolean;
  profileImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAccountFormValues {
  name: string;
  email: string;
  phone: string;
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export interface IChangePasswordValues {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
