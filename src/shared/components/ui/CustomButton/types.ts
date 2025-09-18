export type CustomButtonProps = {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  label?: string;
};

export type CustomButtonEmits = {
  click: [event: MouseEvent];
};

export type ButtonVariant = NonNullable<CustomButtonProps["variant"]>;
export type ButtonSize = NonNullable<CustomButtonProps["size"]>;
export type ButtonType = NonNullable<CustomButtonProps["type"]>;
