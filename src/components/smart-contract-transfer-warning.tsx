import { AlertTriangleIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const TEXT_KEYS = {
  transfer: 'transfer.smartContractWarning.text',
  dapp: 'transfer.smartContractWarning.textDapp',
  asset: 'transfer.smartContractWarning.textAsset',
} as const

type SmartContractTransferWarningProps = {
  contractName: string
  variant?: keyof typeof TEXT_KEYS
}

const SmartContractTransferWarning = ({
  contractName,
  variant = 'transfer',
}: SmartContractTransferWarningProps) => {
  const { t } = useTranslation()

  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
      <div className="flex items-start gap-2">
        <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">
            {t('transfer.smartContractWarning.title')}
          </p>
          <p className="mt-1 break-words text-sm text-muted-foreground">
            {t(TEXT_KEYS[variant], { contractName })}
          </p>
        </div>
      </div>
    </div>
  )
}

export default SmartContractTransferWarning
