'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { SelectDropdown } from '@/components/select-dropdown'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { showSubmittedData } from '@/utils/show-submitted-data'
import { Ausschreibung } from '../data/schema'

const formSchema = z.object({
  title: z.string().min(1, 'Titel ist erforderlich.'),
  status: z.string().min(1, 'Status ist erforderlich.'),
  label: z.string().min(1, 'Label ist erforderlich.'),
  priority: z.string().min(1, 'Priorität ist erforderlich.'),
})

type AusschreibungForm = z.infer<typeof formSchema>

interface Props {
  currentRow?: Ausschreibung
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AusschreibungenActionDialog({ currentRow, open, onOpenChange }: Props) {
  const isEdit = !!currentRow
  const form = useForm<AusschreibungForm>({
    resolver: zodResolver(formSchema),
    defaultValues: isEdit
      ? {
          title: currentRow.title,
          status: currentRow.status,
          label: currentRow.label,
          priority: currentRow.priority,
        }
      : {
          title: '',
          status: '',
          label: '',
          priority: '',
        },
  })

  const onSubmit = (values: AusschreibungForm) => {
    form.reset()
    showSubmittedData(values)
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset()
        onOpenChange(state)
      }}
    >
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader className='text-left'>
          <DialogTitle>{isEdit ? 'Ausschreibung bearbeiten' : 'Neue Ausschreibung erstellen'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Bearbeiten Sie die Ausschreibung hier. ' : 'Erstellen Sie eine neue Ausschreibung hier. '}
            Klicken Sie auf Speichern, wenn Sie fertig sind.
          </DialogDescription>
        </DialogHeader>
        <div className='-mr-4 h-[26.25rem] w-full overflow-y-auto py-1 pr-4'>
          <Form {...form}>
            <form
              id='ausschreibung-form'
              onSubmit={form.handleSubmit(onSubmit)}
              className='space-y-4 p-0.5'
            >
              <FormField
                control={form.control}
                name='title'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-right'>
                      Titel
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Ausschreibungstitel eingeben'
                        className='col-span-4'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='status'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-right'>
                      Status
                    </FormLabel>
                    <SelectDropdown
                      defaultValue={field.value}
                      onValueChange={field.onChange}
                      placeholder='Status auswählen'
                      className='col-span-4'
                      items={[
                        { label: 'In Bearbeitung', value: 'in progress' },
                        { label: 'Backlog', value: 'backlog' },
                        { label: 'Zu erledigen', value: 'todo' },
                        { label: 'Abgebrochen', value: 'canceled' },
                        { label: 'Erledigt', value: 'done' },
                      ]}
                    />
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='label'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-start space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-right pt-2'>
                      Label
                    </FormLabel>
                    <FormControl className='col-span-4'>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className='flex flex-col space-y-1'
                      >
                        <FormItem className='flex items-center space-y-0 space-x-3'>
                          <FormControl>
                            <RadioGroupItem value='documentation' />
                          </FormControl>
                          <FormLabel className='font-normal'>
                            Dokumentation
                          </FormLabel>
                        </FormItem>
                        <FormItem className='flex items-center space-y-0 space-x-3'>
                          <FormControl>
                            <RadioGroupItem value='feature' />
                          </FormControl>
                          <FormLabel className='font-normal'>Feature</FormLabel>
                        </FormItem>
                        <FormItem className='flex items-center space-y-0 space-x-3'>
                          <FormControl>
                            <RadioGroupItem value='bug' />
                          </FormControl>
                          <FormLabel className='font-normal'>Fehler</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='priority'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-start space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-right pt-2'>
                      Priorität
                    </FormLabel>
                    <FormControl className='col-span-4'>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className='flex flex-col space-y-1'
                      >
                        <FormItem className='flex items-center space-y-0 space-x-3'>
                          <FormControl>
                            <RadioGroupItem value='high' />
                          </FormControl>
                          <FormLabel className='font-normal'>Hoch</FormLabel>
                        </FormItem>
                        <FormItem className='flex items-center space-y-0 space-x-3'>
                          <FormControl>
                            <RadioGroupItem value='medium' />
                          </FormControl>
                          <FormLabel className='font-normal'>Mittel</FormLabel>
                        </FormItem>
                        <FormItem className='flex items-center space-y-0 space-x-3'>
                          <FormControl>
                            <RadioGroupItem value='low' />
                          </FormControl>
                          <FormLabel className='font-normal'>Niedrig</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <DialogFooter>
          <Button type='submit' form='ausschreibung-form'>
            Änderungen speichern
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
