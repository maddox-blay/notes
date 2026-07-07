import { ButtonWithTooltip } from "@mdxeditor/editor";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Save } from "lucide-react";

export function SaveToolbarButton({ onClick }: {onClick: ()=> void} ) {
  return (
    <ButtonWithTooltip
      title="Save"
      onClick={onClick}
      className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "h-8 w-8")}
    >
      <Save className="h-4 w-4" />
    </ButtonWithTooltip>
  );
}
