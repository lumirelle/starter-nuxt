export function useNavRepository() {
  return {
    get: async () => {
      try {
        return await $fetch('/api/v1/nav')
      } catch (error) {
        console.error('Fetching nav failure.\n\n', error)
      }
    },
  }
}
