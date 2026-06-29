import { voters } from '../data/mockData.js'
import { fakeResponse } from './apiClient.js'

export const userService = {
  getVoters: () => fakeResponse(voters),
  approveVoter: (id) => fakeResponse({ id, status: 'approved' }),
  rejectVoter: (id) => fakeResponse({ id, status: 'rejected' }),
  updateProfile: (payload) => fakeResponse(payload),
}
