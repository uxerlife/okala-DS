import ButtonLarge from "./ButtonLarge";
import ButtonMedium from "./ButtonMedium";
import ButtonSmall from "./ButtonSmall";
import type { ButtonProps } from "./types";

export default function Button(props: ButtonProps) {
  const size = props.size ?? "Large";
  if (size === "Large")  return <ButtonLarge  {...props} />;
  if (size === "Medium") return <ButtonMedium {...props} />;
  return <ButtonSmall {...props} />;
}
