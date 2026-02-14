import axios from "axios";

const LIST_REST_API_BASED_URL = 'http://localhost:8085/api/v5/vanshawali/family/user/list';
const ADD_REST_API_BASED_URL = 'http://localhost:8085/api/v5/vanshawali/family/user/create';
const GET_USER_REST_API_BASED_URL = 'http://localhost:8085/api/v5/vanshawali/family/user';
const UPDATE_REST_API_BASED_URL = 'http://localhost:8085/api/v5/vanshawali/family/user/update';
const REMOVE_REST_API_BASED_URL = 'http://localhost:8085/api/v5/vanshawali/family/user/delete';

export const userList = ()=> axios.get(LIST_REST_API_BASED_URL);
export const createFamilyUser = (familyuser)=> axios.post(ADD_REST_API_BASED_URL,familyuser);
export const getSingleUser = (familyId)=> axios.get(GET_USER_REST_API_BASED_URL + '/'+familyId);
export const updateFamilyUser = (familyId,familyuser)=> axios.put(UPDATE_REST_API_BASED_URL + '/'+familyId,familyuser);
export const deleteFamilyUser = (familyId)=> axios.delete(REMOVE_REST_API_BASED_URL + '/'+familyId);