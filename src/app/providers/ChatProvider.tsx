// src/app/ChatProvider.tsx
'use client'

import React, { useEffect } from 'react'
import { useUserStore } from '@/entities/user/model/userStore'
import { useChannelStore } from '@/entities/channel/model/channelStore'
import { channelApi } from '@/entities/channel/api/channelApi'
import { useQuery } from '@tanstack/react-query'
import { User } from '@/shared/types/chat'
import { Channel } from '@/shared/types/chat'
import { userApi } from '@/entities/user/api/userApi'

export function ChatProvider({ children }: { children: React.ReactNode }) {
	const { setUsers, setCurrentUser } = useUserStore()
	const { setChannels, setCurrentChannel } = useChannelStore()

	// Fetch users
	const { data: usersData } = useQuery({
		queryKey: ['users'],
		queryFn: userApi.fetchUsers,
	})

	// Fetch channels
	const { data: channelsData } = useQuery({
		queryKey: ['channels'],
		queryFn: channelApi.fetchChannels,
	})

	// Handle users data when it's loaded
	useEffect(() => {
		if (usersData && usersData.length > 0) {
			setUsers(usersData)
			// Check if current user is already set to avoid unnecessary updates
			const currentState = useUserStore.getState()
			if (!currentState.currentUser) {
				setCurrentUser(usersData[0])
			}
		}
	}, [usersData, setUsers, setCurrentUser])

	// Handle channels data when it's loaded
	useEffect(() => {
		if (channelsData && channelsData.length > 0) {
			setChannels(channelsData)
			// Check if current channel is already set to avoid unnecessary updates
			const currentState = useChannelStore.getState()
			if (!currentState.currentChannel) {
				setCurrentChannel(channelsData[0])
			}
		}
	}, [channelsData, setChannels, setCurrentChannel])

	return <>{children}</>
}
