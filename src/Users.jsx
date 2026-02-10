import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./useActions";

const Users = () => {
    const dispatch = useDispatch();
    const { loading, data, error } = useSelector(
        (state) => state.users
    );

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    if (loading) return <h2>Loading...</h2>;
    if (error) return <h2>Error: {error}</h2>;
    console.log(data, 'data');


    return (
        <ul>
            {data.map((user) => (
                <li key={user.id}>{user.name}{user.email}</li>

            ))}
        </ul>
    );
};

export default Users;
