import {
  type ConnectionRoute,
  defaultRouteLabelText,
  ROUTE_NAME_MAX_LENGTH,
} from "@t3tools/client-runtime/connection";
import { T, useGT, useMessages } from "gt-react";
import { useState } from "react";

import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

/** Names a route on this device. `route` is null while closed. */
export function RenameRouteDialog({
  route,
  onClose,
  onRename,
}: {
  readonly route: ConnectionRoute | null;
  readonly onClose: () => void;
  readonly onRename: (route: ConnectionRoute, name: string) => void;
}) {
  return (
    <Dialog
      open={route !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogPopup className="max-w-md">
        {route === null ? null : (
          <RenameRouteForm
            route={route}
            onSave={(name) => {
              onRename(route, name);
              onClose();
            }}
          />
        )}
      </DialogPopup>
    </Dialog>
  );
}

function RenameRouteForm({
  route,
  onSave,
}: {
  readonly route: ConnectionRoute;
  readonly onSave: (name: string) => void;
}) {
  const gt = useGT();
  const messages = useMessages();
  const [name, setName] = useState(route.name ?? "");
  return (
    <form
      className="flex min-h-0 flex-col"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(name);
      }}
    >
      <DialogHeader>
        <DialogTitle>
          <T>Rename route</T>
        </DialogTitle>
      </DialogHeader>
      <DialogPanel>
        <div className="grid gap-1.5">
          <Label htmlFor="route-name">
            <T>Name</T>
          </Label>
          <Input
            id="route-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={defaultRouteLabelText(route, messages)}
            maxLength={ROUTE_NAME_MAX_LENGTH}
            autoFocus
          />
          <p className="text-sm text-muted-foreground">
            {gt`Only this device shows the name. Leave it empty to use the default.`}
          </p>
        </div>
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          <T>Cancel</T>
        </DialogClose>
        <Button type="submit">{gt`Save`}</Button>
      </DialogFooter>
    </form>
  );
}
