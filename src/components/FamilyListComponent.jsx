import React, { useEffect, useState } from 'react'
import { deleteFamilyUser, userList } from '../services/FamilyUserService';
import { useNavigate, useParams } from 'react-router-dom';

const FamilyListComponent = () => {

    const [familyuser,setFamilyUser]=useState([]);

    const navigator=useNavigate();
    const familyId=useParams();

    useEffect(()=>{
        getAllFamilyUser();
    },[])

    function getAllFamilyUser(){
        userList().then((respone)=>{
            setFamilyUser(respone.data);
        }).catch(error=>{
            console.error(error);
        })
    }

    function addNewMember(){
        navigator('/addmember')
    }

    function updateUser(familyId){
        navigator(`/editmember/${familyId}`)
    }

    function ViewUser(familyId){
        navigator(`/viewmember/${familyId}`)
    }
    function removeUser(familyId){
        console.log(familyId);
        deleteFamilyUser(familyId).then((response)=>{
            getAllFamilyUser();
        }).catch(error=>{
            console.error(error);
        })
    }


  return (
    <div className='container'>
        <h1 className='text-center'>list of family members</h1>
        <button className='btn btn-info' onClick={addNewMember}>add member</button>
      <table className='table'>
        <thead>
            <tr>
                <th>Sr.No</th>
                <th>FirstName</th>
                <th>LastName</th>
                <th>Address</th>
                <th>Mobile.No</th>
                <th>Actions</th>
                <th>Actions</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {
                familyuser.map(user=>
                (
                  <tr key={user.familyId}>
                    <td>{user.familyId}</td>
                    <td>{user.firstName}</td>
                    <td>{user.lastName}</td>
                    <td>{user.address}</td>
                    <td>{user.mobile}</td>
                    <td>
                        <button className='btn btn-info'onClick={()=> ViewUser(user.familyId)}>view</button>
                    </td>
                    <td>
                        <button className='btn btn-info' onClick={()=> updateUser(user.familyId)}>update</button>
                    </td>
                    <td>
                        <button className='btn btn-danger' onClick={()=> removeUser(user.familyId)}>delete</button>
                    </td>
                  </tr>  
                )
                )
            }
        </tbody>
      </table>
    </div>
  )
}

export default FamilyListComponent
