import { useEffect, useState } from 'react'
import { supabase } from '../services/supabase'

export default function Groups() {

  const [groupName, setGroupName] =
    useState('')

  const [token, setToken] =
    useState('')

  const [groups, setGroups] =
    useState([])

  const [selectedGroup, setSelectedGroup] =
    useState('')

  async function loadGroups() {

    const { data, error } = await supabase
      .from('groups_data')
      .select('*')

    if(error){
      console.log(error)
      return
    }

    setGroups(data)
  }

  async function createGroup() {

    if(!groupName){
      alert('Enter Group Name')
      return
    }

    const { error } = await supabase
      .from('groups_data')
      .insert([
        {
          group_name: groupName,
          members:[]
        }
      ])

    if(error){
      alert(error.message)
      return
    }

    alert('Group Created')

    setGroupName('')

    loadGroups()
  }

  async function addToGroup() {

    if(!selectedGroup){
      alert('Select Group')
      return
    }

    const group =
      groups.find(
        g => g.id == selectedGroup
      )

    const { data: customer } = await supabase
      .from('customers')
      .select('*')
      .eq('token', token)
      .single()

    if(!customer){
      alert('Customer Not Found')
      return
    }

    const updatedMembers = [
      ...(group.members || []),
      customer
    ]

    const { error } = await supabase
      .from('groups_data')
      .update({
        members: updatedMembers
      })
      .eq('id', group.id)

    if(error){
      alert(error.message)
      return
    }

    alert('Customer Added')

    setToken('')

    loadGroups()
  }

  useEffect(()=>{
    loadGroups()
  },[])

  return (

    <div style={{
      background:'white',
      padding:'20px',
      borderRadius:'16px',
      marginTop:'20px',
      boxShadow:'0 2px 10px rgba(0,0,0,0.08)'
    }}>

      <h2 style={{
        marginBottom:'15px'
      }}>
        Groups
      </h2>

      <input
        placeholder="Group Name"
        value={groupName}
        onChange={(e)=>
          setGroupName(e.target.value)
        }
        style={inputStyle}
      />

      <button
        onClick={createGroup}
        style={blueButton}
      >
        Create Group
      </button>

      <hr style={{
        margin:'20px 0'
      }}/>

      <input
        placeholder="Customer Token"
        value={token}
        onChange={(e)=>
          setToken(e.target.value)
        }
        style={inputStyle}
      />

      <select
        value={selectedGroup}
        onChange={(e)=>
          setSelectedGroup(e.target.value)
        }
        style={inputStyle}
      >

        <option value="">
          Select Group
        </option>

        {

          groups.map(group=>(

            <option
              key={group.id}
              value={group.id}
            >
              {group.group_name}
            </option>

          ))

        }

      </select>

      <button
        onClick={addToGroup}
        style={greenButton}
      >
        Add Customer To Group
      </button>

      <h3 style={{
        marginTop:'25px'
      }}>
        Saved Groups
      </h3>

      {

        groups.map(group=>(

          <div
            key={group.id}
            style={{
              background:'#f9fafb',
              padding:'15px',
              borderRadius:'12px',
              marginTop:'10px'
            }}
          >

            <h4>
              {group.group_name}
            </h4>

            <p>
              Members:
              {(group.members || []).length}
            </p>

          </div>

        ))

      }

    </div>
  )
}

const inputStyle = {
  width:'100%',
  padding:'14px',
  marginTop:'10px',
  border:'1px solid #d1d5db',
  borderRadius:'12px'
}

const blueButton = {
  width:'100%',
  padding:'14px',
  marginTop:'15px',
  border:'none',
  borderRadius:'12px',
  background:'#2563eb',
  color:'white',
  fontWeight:'bold'
}

const greenButton = {
  width:'100%',
  padding:'14px',
  marginTop:'15px',
  border:'none',
  borderRadius:'12px',
  background:'#10b981',
  color:'white',
  fontWeight:'bold'
}