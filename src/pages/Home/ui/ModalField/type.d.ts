import { FilterItem } from '@/shared/api/types/Filter'
import { SearchRequestOptions } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

export type ModalFieldProps = FilterItem & {
	value?: SearchRequestOptions
	onChangeOptions: (value: SearchRequestOptions) => void
}
