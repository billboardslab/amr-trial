"use client";

import { useEffect, useState } from "react";
import { Image } from "react-konva";

type Props = {
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  rotation: number;
  draggable: boolean;
  onClick: () => void;
  onDragEnd: (x: number, y: number) => void;
  onTransformEnd: (payload: { x: number; y: number; width: number; height: number; rotation: number }) => void;
};

export function KonvaImageNode(props: Props) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new window.Image();
    img.src = props.src;
    img.crossOrigin = "anonymous";
    img.onload = () => setImage(img);
  }, [props.src]);

  return (
    <Image
      image={image ?? undefined}
      {...props}
      onTransformEnd={(evt) => {
        const node = evt.target;
        const scaleX = node.scaleX();
        const scaleY = node.scaleY();
        node.scaleX(1);
        node.scaleY(1);
        props.onTransformEnd({
          x: node.x(),
          y: node.y(),
          width: Math.max(30, node.width() * scaleX),
          height: Math.max(30, node.height() * scaleY),
          rotation: node.rotation(),
        });
      }}
      onDragEnd={(evt) => props.onDragEnd(evt.target.x(), evt.target.y())}
      onClick={props.onClick}
      onTap={props.onClick}
    />
  );
}
