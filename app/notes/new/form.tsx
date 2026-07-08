'use client'

import * as z from 'zod';
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from 'sonner';
import { Button } from "@/components/ui/button"
import { createNote } from './actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"



const formSchema = z.object({
  title: z
    .string()
    .min(3, "title must be at least 3 characters.")
    .max(32, "title must be at most 32 characters."),
})

interface NoteDetailsFormProps{
  getContent: () => string;
  getNote: (id: number) => void;
}

type formData = z.infer<typeof formSchema>;

export function NoteDetailsForm({ getContent, getNote }: NoteDetailsFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
    },
  })
 

  async function onSubmit(data: formData) {
    const title = data.title
    const content = getContent();
    try {
      const note = await createNote(title, content);
      getNote(note.id);
      toast.success("document saved(test)")
    } catch (error) {
      toast.error("form not created")
    }
  }

  return (
    <Card className="w-full sm:max-w-md border-none shadow-none">
      <CardHeader>
        <CardTitle>Save Note</CardTitle>
        <CardDescription>
            enter details of your note
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form 
        id="form-rhf-demo" 
        onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Note Title
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Untitled"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="submit" form="form-rhf-demo">
            Save
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
