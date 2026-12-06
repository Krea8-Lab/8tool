import { Portal, type ComponentProps, type JSX } from "@solidjs/web";
import * as drawer from "@zag-js/drawer";
import { normalizeProps, useMachine } from "@zag-js/solid";
import { Show, createContext, createMemo, createUniqueId, omit, useContext } from "solid-js";
import { MultiplyIcon } from "~/components/icons";
import { cn } from "~/utils/cn";

interface DrawerContextType {
  api: () => drawer.Api;
}

const DrawerContext = createContext<DrawerContextType>();

export type DrawerRootProps = Partial<drawer.Props> & {
  children?: JSX.Element;
};

export function DrawerRoot(props: DrawerRootProps) {
  const service = useMachine(drawer.machine, () => ({
    id: props.id || createUniqueId(),
    ...omit(props, "children", "id"),
  }));

  const api = createMemo(() => drawer.connect(service, normalizeProps));

  return <DrawerContext value={{ api }}>{props.children}</DrawerContext>;
}

export type DrawerTriggerProps = ComponentProps<"button"> & drawer.TriggerProps;

export function DrawerTrigger(props: DrawerTriggerProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class", "children", "value");

  return (
    <button
      type="button"
      {...(ctx ? ctx.api().getTriggerProps({ value: props.value }) : {})}
      class={cn(
        "text-gray-12 hover:border-gray-a6 hover:bg-gray-a3 focus-visible:outline-brand inline-flex h-10 cursor-pointer items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        props.class,
      )}
      {...others}
    >
      {props.children}
    </button>
  );
}

export type DrawerBackdropProps = ComponentProps<"div">;

export function DrawerBackdrop(props: DrawerBackdropProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class");

  return (
    <Portal>
      <div
        {...(ctx ? ctx.api().getBackdropProps() : {})}
        class={cn(
          "fixed inset-0 z-50 bg-black/60 data-[state=closed]:[animation:fade-out_0.3s_cubic-bezier(0.4,0,0.2,1)] data-[state=open]:[animation:fade-in_0.5s_cubic-bezier(0.32,0.72,0,1)]",
          props.class,
        )}
        {...others}
      />
    </Portal>
  );
}

export type DrawerPositionerProps = ComponentProps<"div">;

export function DrawerPositioner(props: DrawerPositionerProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class", "children");

  return (
    <Portal>
      <div
        {...(ctx ? ctx.api().getPositionerProps() : {})}
        class={cn(
          "fixed inset-0 z-50 flex items-end justify-center data-[swipe-direction=left]:items-stretch data-[swipe-direction=left]:justify-start data-[swipe-direction=right]:items-stretch data-[swipe-direction=right]:justify-end data-[swipe-direction=up]:items-start",
          props.class,
        )}
        {...others}
      >
        {props.children}
      </div>
    </Portal>
  );
}

export type DrawerContentProps = ComponentProps<"div"> & drawer.ContentProps;

export function DrawerContent(props: DrawerContentProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class", "children", "draggable");

  return (
    <div
      {...(ctx ? ctx.api().getContentProps({ draggable: props.draggable }) : {})}
      class={cn(
        "relative flex h-full max-h-[96svh] w-full flex-col rounded-t-[16px] border border-border bg-card px-5 text-card-foreground shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none [--bleed:3rem] after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-[var(--bleed)] after:bg-inherit after:content-[''] data-[state=closed]:[animation:slide-out-bottom_0.3s_cubic-bezier(0.4,0,0.2,1)] data-[state=open]:[animation:slide-in-bottom_0.5s_cubic-bezier(0.32,0.72,0,1)] data-[swipe-direction=left]:max-h-none data-[swipe-direction=left]:max-w-[400px] data-[swipe-direction=left]:rounded-l-none data-[swipe-direction=left]:rounded-r-[16px] data-[swipe-direction=left]:after:inset-x-auto data-[swipe-direction=left]:after:inset-y-0 data-[swipe-direction=left]:after:top-0 data-[swipe-direction=left]:after:right-full data-[swipe-direction=left]:after:h-auto data-[swipe-direction=left]:after:w-[var(--bleed)] data-[swipe-direction=left]:data-[state=closed]:[animation:slide-out-left_0.3s_cubic-bezier(0.4,0,0.2,1)] data-[swipe-direction=left]:data-[state=open]:[animation:slide-in-left_0.5s_cubic-bezier(0.32,0.72,0,1)] data-[swipe-direction=right]:max-h-none data-[swipe-direction=right]:max-w-[400px] data-[swipe-direction=right]:rounded-l-[16px] data-[swipe-direction=right]:rounded-r-none data-[swipe-direction=right]:after:inset-x-auto data-[swipe-direction=right]:after:inset-y-0 data-[swipe-direction=right]:after:top-0 data-[swipe-direction=right]:after:left-full data-[swipe-direction=right]:after:h-auto data-[swipe-direction=right]:after:w-[var(--bleed)] data-[swipe-direction=right]:data-[state=closed]:[animation:slide-out-right_0.3s_cubic-bezier(0.4,0,0.2,1)] data-[swipe-direction=right]:data-[state=open]:[animation:slide-in-right_0.5s_cubic-bezier(0.32,0.72,0,1)] data-[swipe-direction=up]:rounded-t-none data-[swipe-direction=up]:rounded-b-[16px] data-[swipe-direction=up]:after:top-auto data-[swipe-direction=up]:after:bottom-full data-[swipe-direction=up]:data-[state=closed]:[animation:slide-out-top_0.3s_cubic-bezier(0.4,0,0.2,1)] data-[swipe-direction=up]:data-[state=open]:[animation:slide-in-top_0.5s_cubic-bezier(0.32,0.72,0,1)]",
        props.class,
      )}
      {...others}
    >
      {props.children}
    </div>
  );
}

export type DrawerGrabberProps = ComponentProps<"div">;

export function DrawerGrabber(props: DrawerGrabberProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class", "children");

  return (
    <div
      {...(ctx ? ctx.api().getGrabberProps() : {})}
      class={cn(
        "group flex w-full shrink-0 cursor-grab touch-none items-center justify-center py-5 select-none active:cursor-grabbing",
        props.class,
      )}
      {...others}
    >
      {props.children || <DrawerGrabberIndicator />}
    </div>
  );
}

export type DrawerGrabberIndicatorProps = ComponentProps<"div">;

export function DrawerGrabberIndicator(props: DrawerGrabberIndicatorProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class");

  return (
    <div
      {...(ctx ? ctx.api().getGrabberIndicatorProps() : {})}
      class={cn(
        "h-1 w-10 rounded-full bg-muted-foreground/30 transition-colors group-hover:bg-muted-foreground/60",
        props.class,
      )}
      {...others}
    />
  );
}

export type DrawerTitleProps = ComponentProps<"h2">;

export function DrawerTitle(props: DrawerTitleProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class", "children");

  return (
    <h2
      {...(ctx ? ctx.api().getTitleProps() : {})}
      class={cn("m-0 mb-2 text-lg leading-7 font-medium text-foreground", props.class)}
      {...others}
    >
      {props.children}
    </h2>
  );
}

export type DrawerDescriptionProps = ComponentProps<"p">;

export function DrawerDescription(props: DrawerDescriptionProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class", "children");

  return (
    <p
      {...(ctx ? ctx.api().getDescriptionProps() : {})}
      class={cn("mt-1 mb-0 text-sm leading-6 text-muted-foreground", props.class)}
      {...others}
    >
      {props.children}
    </p>
  );
}

export type DrawerCloseTriggerProps = ComponentProps<"button">;

export function DrawerCloseTrigger(props: DrawerCloseTriggerProps) {
  const ctx = useContext(DrawerContext);
  const others = omit(props, "class", "children");

  return (
    <button
      type="button"
      aria-label="Close"
      {...(ctx ? ctx.api().getCloseTriggerProps() : {})}
      class={cn(
        "absolute top-12 right-4 flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border-none bg-transparent p-0 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring [&_svg]:h-4 [&_svg]:w-4",
        props.class,
      )}
      {...others}
    >
      {props.children || <MultiplyIcon class="h-4 w-4" />}
    </button>
  );
}

export type DrawerBodyProps = ComponentProps<"div">;

export function DrawerBody(props: DrawerBodyProps) {
  const others = omit(props, "class", "children");
  return (
    <div
      class={cn("mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col gap-4", props.class)}
      {...others}
    >
      {props.children}
    </div>
  );
}

export type DrawerScrollableProps = ComponentProps<"div">;

export function DrawerScrollable(props: DrawerScrollableProps) {
  const others = omit(props, "class", "children");
  return (
    <div
      class={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-y-contain py-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-[3px] [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb:hover]:bg-muted-foreground/50 [&::-webkit-scrollbar-track]:bg-transparent",
        props.class,
      )}
      {...others}
    >
      {props.children}
    </div>
  );
}

export type DrawerScrollableItemProps = ComponentProps<"div">;

export function DrawerScrollableItem(props: DrawerScrollableItemProps) {
  const others = omit(props, "class", "children");
  return (
    <div
      class={cn(
        "flex h-12 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/50 px-4 text-sm font-medium text-secondary-foreground transition-colors hover:border-ring/40 hover:bg-secondary",
        props.class,
      )}
      {...others}
    >
      {props.children}
    </div>
  );
}

export interface DrawerProps extends DrawerRootProps {
  trigger?: JSX.Element;
  title?: JSX.Element;
  description?: JSX.Element;
  showGrabber?: boolean;
  showClose?: boolean;
  backdropClass?: string;
  positionerClass?: string;
  contentClass?: string;
  bodyClass?: string;
}

export function DrawerComponent(props: DrawerProps) {
  const rootProps = omit(
    props,
    "trigger",
    "title",
    "description",
    "showGrabber",
    "showClose",
    "backdropClass",
    "positionerClass",
    "contentClass",
    "bodyClass",
    "children",
  );

  const hasConvenienceProps = () =>
    Boolean(
      props.trigger !== undefined || props.title !== undefined || props.description !== undefined,
    );

  return (
    <DrawerRoot {...rootProps}>
      <Show when={hasConvenienceProps()} fallback={props.children}>
        <Show when={props.trigger}>
          <DrawerTrigger>{props.trigger}</DrawerTrigger>
        </Show>
        <DrawerBackdrop class={props.backdropClass} />
        <DrawerPositioner class={props.positionerClass}>
          <DrawerContent class={props.contentClass}>
            <Show when={props.showGrabber !== false}>
              <DrawerGrabber>
                <DrawerGrabberIndicator />
              </DrawerGrabber>
            </Show>
            <Show when={props.title}>
              <DrawerTitle>{props.title}</DrawerTitle>
            </Show>
            <Show when={props.description}>
              <DrawerDescription>{props.description}</DrawerDescription>
            </Show>
            <DrawerBody class={props.bodyClass}>{props.children}</DrawerBody>
            <Show when={props.showClose !== false}>
              <DrawerCloseTrigger />
            </Show>
          </DrawerContent>
        </DrawerPositioner>
      </Show>
    </DrawerRoot>
  );
}

export const Drawer = Object.assign(DrawerComponent, {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Backdrop: DrawerBackdrop,
  Positioner: DrawerPositioner,
  Content: DrawerContent,
  Grabber: DrawerGrabber,
  GrabberIndicator: DrawerGrabberIndicator,
  Title: DrawerTitle,
  Description: DrawerDescription,
  CloseTrigger: DrawerCloseTrigger,
  Body: DrawerBody,
  Scrollable: DrawerScrollable,
  ScrollableItem: DrawerScrollableItem,
});

export default Drawer;
