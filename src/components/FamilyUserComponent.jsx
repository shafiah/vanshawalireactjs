import React, { useEffect, useState } from 'react'
import { createFamilyUser, getSingleUser, updateFamilyUser } from '../services/FamilyUserService';
import { useNavigate, useParams } from 'react-router-dom';

const FamilyUserComponent = () => {

    const [firstName,setFirstName] = useState('');
    const [lastName,setLastName] = useState('');
    const [address,setAddress] = useState('');
    const [mobile,setMobile] = useState('');

    const navigator=useNavigate();
    const {familyId}=useParams();

    useEffect(()=>{

        if(familyId){
            getSingleUser(familyId).then((response)=>{
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setAddress(response.data.address);
                setMobile(response.data.mobile);
            }).catch(error=>{
                console.error(error);
            })
        }
    },[familyId])

    function saveOrUpdateFamilyUser(e){

        e.preventDefault();
        const familyuser = {firstName,lastName,address,mobile}
        console.log(familyuser);
        if(familyId){
            updateFamilyUser(familyId,familyuser).then((response)=>{
                console.log(response.data);
                navigator('/userlist')
            }).catch(error=>{
                console.error(error);
            })
        }
        else{
           createFamilyUser(familyuser).then((response)=>{
            console.log(response.data);
            navigator('/userlist')
        }).catch(error=>{
            console.error(error);
        }) 
        }
        
    }

    function pageTitle(){
        if(familyId){
            return <h1 className='text-center'>update family member</h1>
        }
        else{
            return <h1 className='text-center'>add family member</h1>
        }
    }

  return (
    <div className='container'>
      {
        pageTitle()
      }
      <div className='row'>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
            <div className='card-body'>
                <form>
                    <div className='form-group mb-2'>
                        <label className='form-label'>FirstName</label>
                        <input type='text'
                        placeholder='FirstName'
                        name='firstName'
                        value={firstName}
                        className='form-control'
                        onChange={(e)=> setFirstName(e.target.value)}></input>
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>LastNamr</label>
                        <input type='text'
                        placeholder='LastName'
                        name='lastName'
                        value={lastName}
                        className='form-control'
                        onChange={(e)=> setLastName(e.target.value)}></input>
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Address</label>
                        <input type='text'
                        placeholder='Address'
                        name='address'
                        value={address}
                        className='form-control'
                        onChange={(e)=> setAddress(e.target.value)}></input>
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Mobile.No</label>
                        <input type='text'
                        placeholder='Mobile.No'
                        name='mobile'
                        value={mobile}
                        className='form-control'
                        onChange={(e)=> setMobile(e.target.value)}></input>
                    </div>
                    <div>
                        <button className='btn btn-success' onClick={saveOrUpdateFamilyUser}>submit</button>
                    </div>
                </form>
            </div>
        </div>
      </div>
    </div>
  )
}

export default FamilyUserComponent
