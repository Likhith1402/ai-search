export type SearchResult = {
title: string
link: string
snippet: string
}


export type PaneState = {
query: string
loading: boolean
results: SearchResult[]
error?: string
}


export type SearchBoxProps = {
placeholder?: string
initialValue?: string
onSearch: (q: string) => void
}