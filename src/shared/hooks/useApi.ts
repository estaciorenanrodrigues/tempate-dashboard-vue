import { ref } from 'vue'
import axios from 'axios'
import type { ApiResponse, ApiError } from '@/shared/types'

export const useApi = () => {
  const loading = ref(false)
  const error = ref<ApiError | null>(null)

  const request = async <T>(url: string, options?: any): Promise<ApiResponse<T> | null> => {
    try {
      loading.value = true
      error.value = null
      
      const response = await axios(url, options)
      return response.data
    } catch (err: any) {
      error.value = {
        message: err.message || 'Erro na requisição',
        status: err.response?.status || 500,
        code: err.code
      }
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    request
  }
}
