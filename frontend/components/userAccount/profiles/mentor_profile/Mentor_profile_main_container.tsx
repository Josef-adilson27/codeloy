import React from 'react';
import { useParams } from "next/navigation";
import { useGetUserById } from '@/api/user/user.hooks';

const MentorProfileMainContainer = () => {
      const params = useParams();
      console.log(params.id);
        const { data } = useGetUserById(params.id as string);
        console.log(data?.user);
    return (
        <div>
            devee
        </div>
    );
}

export default MentorProfileMainContainer;
