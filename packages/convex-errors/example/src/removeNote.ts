// `remove` and `close` stand for a mutation and the app's own function.
import { toast } from "sonner";
import { errors } from "@convex/errors";

export const removeNote = async (remove: () => Promise<null>, close: () => void) => {
  try {
    await remove();
    close();
  } catch (error) {
    console.error(error);
    toast.error(errors.message(error));
  }
};
