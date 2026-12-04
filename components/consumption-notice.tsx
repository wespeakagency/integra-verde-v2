"use client"

import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Cifra, periodicidad y texto pendientes de validación con negocio antes de fijarlos.
export const CONSUMPTION_NOTICE_COPY =
  "Para que un sistema solar represente un ahorro significativo, recomendamos recibos de luz de $3,000 bimestrales o más. Si el tuyo es menor, con gusto puedes contactarnos más adelante si cambia tu consumo."

export function ConsumptionNoticeBanner() {
  return (
    <div
      role="note"
      className="flex items-start gap-3 border-b border-green-100 bg-green-50 px-6 py-4 text-sm text-green-900"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>{CONSUMPTION_NOTICE_COPY}</p>
    </div>
  )
}

interface ConsumptionNoticeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ConsumptionNoticeDialog({ open, onOpenChange }: ConsumptionNoticeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Antes de cotizar</DialogTitle>
          <DialogDescription className="text-base text-gray-600">{CONSUMPTION_NOTICE_COPY}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              className="bg-green-600 text-white hover:bg-green-700"
              data-ttq-event="ClickButton"
              data-ttq-label="consumption_notice_ack"
              data-ttq-placement="consumption_notice_modal"
            >
              Entendido, continuar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
