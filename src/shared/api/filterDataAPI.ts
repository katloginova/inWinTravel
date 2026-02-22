const URL = 'http://localhost:3001/filterItems'

export const API = {
	get: () => fetch(URL).then(res => res.json())
}
