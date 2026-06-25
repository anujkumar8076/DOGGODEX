"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { sfx } from "@/lib/sound";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-3 border-outline font-display font-bold tracking-tight transition-[transform,box-shadow,background-color] duration-150 ease-out select-none disabled:pointer-events-none disabled:opacity-50 active:translate-x-[2px] active:translate-y-[2px] focus-visible:outline-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-amber text-ink shadow-toy hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-toy-lg active:shadow-toy-sm",
        secondary:
          "bg-sky text-white shadow-toy hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-toy-lg active:shadow-toy-sm",
        cream:
          "bg-cream text-ink shadow-toy hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-toy-lg active:shadow-toy-sm",
        outline:
          "bg-transparent text-ink shadow-toy-sm hover:bg-cream hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-toy",
        ghost:
          "border-transparent shadow-none hover:bg-ink/5 active:translate-x-0 active:translate-y-0",
        destructive:
          "bg-destructive text-white shadow-toy hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-toy-lg",
        link: "border-transparent shadow-none underline-offset-4 hover:underline active:translate-x-0 active:translate-y-0",
      },
      size: {
        sm: "h-9 px-4 text-sm [&_svg]:size-4",
        default: "h-11 px-6 text-base [&_svg]:size-5",
        lg: "h-14 px-8 text-lg [&_svg]:size-6",
        xl: "h-16 px-10 text-xl [&_svg]:size-7",
        icon: "h-11 w-11 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Play a chiptune click on press (default true for non-link buttons). */
  withSound?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, withSound = true, onClick, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        onClick={(e) => {
          if (withSound && variant !== "link") sfx.play("click");
          onClick?.(e as React.MouseEvent<HTMLButtonElement>);
        }}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
