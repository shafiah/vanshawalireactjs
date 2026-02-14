import React, { useEffect, useState } from 'react'
import { getSingleUser } from '../services/FamilyUserService';
import { useParams } from 'react-router-dom';

const ViewUserComponent = () => {

    const {familyId} = useParams();

    const [user, setFamilyUser] = useState([]);

    useEffect(() => {
        getSingleUser(familyId)
            .then(response => setFamilyUser(response.data))
            .catch(error => console.error(error));
    }, [familyId]);

    if (!user) {
        return <h3 className="text-center">Loading...</h3>;
    }


  return (
    <div className='container mt-4'>
      <div className='card shadow-lg'>
        <div className='card-header text-center bg-primary text-white'>
            <h3>User Details</h3>
        </div>
      <div className='card-body'>
        <div className='text-center mb-4'>

        </div>
        <table className='table table-bordered'>
            <tbody>
                            
                            <tr>
                                <th>First Name</th>
                                <td>{user.firstName}</td>
                            </tr>
                            <tr>
                                <th>Last Name</th>
                                <td>{user.lastName}</td>
                            </tr>
                            <tr>
                                <th>Address</th>
                                <td>{user.address}</td>
                            </tr>
                            <tr>
                                <th>Mobile</th>
                                <td>{user.mobile}</td>
                            </tr>
            </tbody>
        </table>
      </div>
      </div>
    </div>
  )
}

export default ViewUserComponent
