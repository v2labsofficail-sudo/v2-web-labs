import React from "react";

type SpriteIconProps = {
  id: string;
  className?: string;
};

export default function SpriteIcon({ id, className = "w-4 h-4" }: SpriteIconProps) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`/icons/sprite.svg#${id}`} />
    </svg>
  );
}
