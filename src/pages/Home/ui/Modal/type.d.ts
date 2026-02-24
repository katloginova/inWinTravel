import { FilterItem } from '@/shared/api/types/Filter'

export type FilterModalProps = {
	data: FilterItem[]
	onClose: () => void
}
