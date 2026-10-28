import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { toast } from "sonner";
import { errors } from "#convex/errors.ts";
import { api } from "#src/lib/api.ts";
import { attempt } from "#src/lib/attempt.ts";

export function App() {
  const [text, setText] = useState("");
  const notes = useQuery(api.notes.list);
  const create = useMutation(api.notes.create);
  const remove = useMutation(api.notes.remove);

  return (
    <main>
      <h1>convex-errors</h1>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          if (await attempt(create({ text }), "Couldn't add the note.")) setText("");
        }}
      >
        <input
          aria-label="New note"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {notes?.map((note) => (
          <li key={note._id}>
            {note.text}{" "}
            <button
              type="button"
              onClick={async () => {
                // Without attempt: catch the error and show errors.message yourself.
                try {
                  await remove({ id: note._id });
                } catch (error) {
                  console.error(error);
                  toast.error(errors.message(error));
                }
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
