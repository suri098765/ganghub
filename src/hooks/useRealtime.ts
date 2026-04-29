"use client";
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function useRealtimePresence(memberName: string) {
  const [onlineMembers, setOnlineMembers] = useState<string[]>([]);

  useEffect(() => {
    // 1. Join a 'channel' for the gang
    const channel = supabase.channel('gang_activity');

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        // Extract the names of everyone currently "tracked"
        const names = Object.values(state)
          .flat()
          .map((p: any) => p.user);
        setOnlineMembers(names);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          // 2. Start tracking this user
          await channel.track({ user: memberName });
        }
      });

    return () => {
      channel.unsubscribe();
    };
  }, [memberName]);

  return onlineMembers;
}