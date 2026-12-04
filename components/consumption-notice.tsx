"use client"

import { Info, Receipt } from "lucide-react"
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
const MIN_BILL_LABEL = "$3,000 bimestrales"
const RECOMMENDATION_PREFIX = "Para que un sistema solar represente un ahorro significativo, recomendamos recibos de luz de "
const RECOMMENDATION_SUFFIX = " o más."
const LOWER_BILL_TEXT = "Si el tuyo es menor, con gusto puedes contactarnos más adelante si cambia tu consumo."

function Recommendation() {
  return (
    <>
      {RECOMMENDATION_PREFIX}
      <strong className="font-semibold text-green-800">{MIN_BILL_LABEL}</strong>
      {RECOMMENDATION_SUFFIX}
    </>
  )
}

export function ConsumptionNoticeBanner() {
  return (
    <div
      role="note"
      className="flex items-start gap-3 border-b border-l-4 border-green-100 border-l-green-600 bg-green-50 px-5 py-4 text-sm leading-relaxed text-gray-700"
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
      <p>
        <Recommendation /> {LOWER_BILL_TEXT}
      </p>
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
      <DialogContent className="w-[calc(100%-2rem)] max-w-md gap-5 rounded-2xl border-0 bg-white p-6 text-gray-900 shadow-2xl sm:rounded-2xl sm:p-8">
        <DialogHeader className="items-center gap-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Receipt className="h-7 w-7" aria-hidden="true" />
          </div>
          <DialogTitle className="text-xl font-bold leading-snug text-gray-900">Antes de cotizar</DialogTitle>
          <DialogDescription asChild>
            <div className="space-y-3 text-base leading-relaxed text-gray-600">
              <p>
                <Recommendation />
              </p>
              <p className="text-sm text-gray-500">{LOWER_BILL_TEXT}</p>
            </div>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              size="lg"
              className="w-full bg-green-600 text-base font-semibold text-white hover:bg-green-700"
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
