/*import { useEffect, useState } from "react"

const TEAM_KEY = "pokedex-team-v1"
const MAX_TEAM = 3


function readSavedTeam(validIds) {
  const empty = { memberIds: [], captainId: null }

  try {
    const saved = JSON.parse(localStorage.getItem(TEAM_KEY))
    if (!saved || !Array.isArray(saved.memberIds)) return empty

    
    const memberIds = []
    for (const id of saved.memberIds) {
      if (memberIds.length === MAX_TEAM) break
      if (validIds.includes(id) && !memberIds.includes(id)) memberIds.push(id)
    }

    
    const captainId = memberIds.includes(saved.captainId) ? saved.captainId : null
    return { memberIds, captainId }
  } catch {
    return empty // invalid JSON or blocked storage
  }
}

export default function useTeam(roster) {
  const [team, setTeam] = useState(() => readSavedTeam(roster.map(p => p.id)))
  const [pendingId, setPendingId] = useState(null) // waiting to join, never saved

  useEffect(() => {
    try {
      localStorage.setItem(TEAM_KEY, JSON.stringify(team))
    } catch {
      
    }
  }, [team])

  const { memberIds, captainId } = team
  const isChoosing = pendingId !== null

  function removeMember(id) {
    if (isChoosing) return
    setTeam(current => ({
      memberIds: current.memberIds.filter(memberId => memberId !== id),
      captainId: current.captainId === id ? null : current.captainId,
    }))
  }

  function toggleMember(id) {
    if (isChoosing) return

    if (memberIds.includes(id)) {
      removeMember(id)
    } else if (memberIds.length >= MAX_TEAM) {
      setPendingId(id) 
    } else {
      setTeam(current => ({ ...current, memberIds: [...current.memberIds, id] }))
    }
  }

  function confirmReplacement(oldId) {
    if (pendingId === null) return
    setTeam(current => ({
      
      memberIds: current.memberIds.map(id => (id === oldId ? pendingId : id)),
      // replacing the captain clears the role
      captainId: current.captainId === oldId ? null : current.captainId,
    }))
    setPendingId(null)
  }

  function cancelReplacement() {
    setPendingId(null)
  }

  function makeCaptain(id) {
    if (isChoosing || !memberIds.includes(id)) return
    setTeam(current => ({ ...current, captainId: id }))
  }

  function clearTeam() {
    if (isChoosing) return
    setTeam({ memberIds: [], captainId: null })
  }

  return {
    memberIds,
    captainId,
    pendingId,
    isChoosing,
    maxTeam: MAX_TEAM,
    toggleMember,
    removeMember,
    makeCaptain,
    clearTeam,
    confirmReplacement,
    cancelReplacement,
  }
}*/

import { useState } from "react";

export default function useTeam() {
  const [teamIds, setTeamIds] = useState([]);

  function toggleMember(id) {
    setTeamIds((current) =>
      current.includes(id)
        ? current.filter((memberId) => memberId !== id)
        : [...current, id]
    );
  }

  function clearTeam() {
    setTeamIds([]);
  }

  return { teamIds, toggleMember, clearTeam };
}


