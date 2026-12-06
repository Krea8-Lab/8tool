import { Title, Meta } from "@solidjs/meta";
import { useNavigate } from "@solidjs/router";
import { getRequestEvent } from "@solidjs/web";
import { Krea8LogoIcon } from "~/assets/icons";
import { Button } from "~/components/button";
import { ChevronLeftIcon } from "~/components/icons";

export default function NotFound() {
  const navigate = useNavigate();
  const event = getRequestEvent();

  if (event) {
    event.response.status = 404;
  }

  return (
    <>
      <Title>404: Route Not Found | Code Snippets</Title>
      <Meta name="robots" content="noindex, nofollow" />

      <div class="relative flex min-h-[calc(100dvh-50px)] w-full flex-col items-center justify-center gap-2.5 overflow-hidden p-4 text-balance sm:p-6 md:p-8">
        <Krea8LogoIcon class="size-15 md:size-20" />
        <h1 class="text-lg font-bold md:text-6xl">Page not found.</h1>
        <p class="text-base text-muted-foreground md:text-lg">
          This page does not exist, please head back home and try again.
        </p>
        <Button variant="primary" size="large" onClick={() => navigate("/")}>
          <ChevronLeftIcon class="h-4 w-4" />
          Back to homepage
        </Button>
      </div>
    </>
  );
}
