import type { JSX } from "@solidjs/web";
import { cva, type VariantProps } from "class-variance-authority";
import { Show, omit } from "solid-js";
import { cn } from "~/utils/cn";

export const buttonVariants = cva(
  `inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-all duration-150 hover:cursor-default focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50`,
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:shadow focus-visible:ring-2 focus-visible:ring-ring",
        secondary:
          "border border-border bg-secondary text-secondary-foreground shadow-xs hover:border-ring/40 hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring",
        transparent:
          "text-foreground/80 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
      },
      size: {
        medium: "h-[30px] gap-1.5 rounded-md px-3 text-sm",
        large: "h-9 gap-1.5 px-4 py-2",
      },
      iconOnly: {
        true: "p-0",
      },
    },
    compoundVariants: [
      {
        size: "medium",
        iconOnly: true,
        className: "h-[30px] w-[30px]",
      },
      {
        size: "large",
        iconOnly: true,
        className: "h-9 w-9",
      },
    ],
    defaultVariants: {
      variant: "secondary",
      size: "medium",
      iconOnly: false,
    },
  },
);

export type ButtonProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    href?: string;
    target?: string;
    rel?: string;
  };

export function Button(props: ButtonProps) {
  const others = omit(
    props,
    "class",
    "variant",
    "size",
    "iconOnly",
    "children",
    "asChild",
    "href",
    "target",
    "rel",
  );

  const classes = () =>
    cn(
      buttonVariants({
        variant: props.variant,
        size: props.size,
        iconOnly: props.iconOnly,
      }),
      props.class,
    );

  return (
    <Show
      when={props.href}
      fallback={
        <button class={classes()} {...others}>
          {props.children}
        </button>
      }
    >
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        class={classes()}
        {...(others as JSX.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {props.children}
      </a>
    </Show>
  );
}
