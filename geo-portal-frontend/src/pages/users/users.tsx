import { PROJECT_COLORS, ROLE } from '../../constants/constants';
import { H2, PrivateContent } from '../../components';
import styled from 'styled-components';
import { request } from '../../utiles';
import { useState, useEffect } from 'react';
import type { IUser, IRole } from '../../constants/constants';
import { UsersTableRow } from './components/users-table-row';
import { UsersRowData } from './components/users-row-data';

const UsersContainer = ({ className }: { className?: string }) => {
    const [users, setUsers] = useState([] as IUser[]);
    const [roles, setRoles] = useState([] as IRole[]);
    const [serverErrorMessage, setServerErrorMessage] = useState('' as string | null);
    const [isUserDeleting, setIsUserDeleting] = useState(false);

    useEffect(() => {
        Promise.all([request('/api/users'), request('/api/users/roles')]).then(
            ([usersData, rolesData]) => {
                if (usersData.error || rolesData.error) {
                    setServerErrorMessage(usersData.error || rolesData.error);
                    return;
                }
                setUsers(usersData.users);
                setRoles(rolesData.roles);
                return;
            },
        );
    }, [isUserDeleting]);

    const onUserDelete = (userId: string | null | undefined) => {
        request(`/api/users/${userId}`, 'DELETE').then((data) => {
            setIsUserDeleting(!isUserDeleting);
            if (data.error) {
                console.log('error: ', data.error);
            }
        });
    };

    return (
        <PrivateContent access={[ROLE.ADMIN]} serverErrorMessage={serverErrorMessage}>
            <div className={className}>
                <H2>Пользователи</H2>
                <UsersTableRow isheader="true">
                    <div className="login-column">Логин</div>
                    <div className="reg-date-column">Дата регистрации</div>
                    <div className="role-column">Роль</div>
                </UsersTableRow>
                {Array.isArray(users) &&
                    users?.map((user) => (
                        <UsersRowData
                            className=""
                            key={user.id}
                            user={user}
                            roles={roles}
                            onUserDelete={onUserDelete}
                        />
                    ))}
            </div>
        </PrivateContent>
    );
};

export const Users = styled(UsersContainer)`
    width: 500px;
    min-height: 360px;
    display: flex;
    flex-direction: column;
    align-items: center;
    align-content: center;
    justify-content: flex-start;
    margin: auto;
    background-color: ${PROJECT_COLORS.white};
    border: 1px solid ${PROJECT_COLORS.grey};
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
    border-radius: 12px;
    padding-bottom: 28px;
`;
