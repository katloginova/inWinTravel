const URL = 'http://localhost:3001/filterItems'

export const filterDataAPI = {
	get: () => fetch(URL).then(res => res.json())
}
