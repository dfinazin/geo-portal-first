import styled from 'styled-components';
import { UsersTableRow } from './users-table-row';
import { PROJECT_COLORS, type IRole, type IUser } from '../../../constants/constants';
import { dateFormated, request } from '../../../utiles';
import { IconMui, Button } from '../../../components';
import { useState } from 'react';

const UsersRowDataContainer = ({
    className,
    user,
    roles,
    onUserDelete,
}: {
    className: string;
    user: IUser;
    roles: IRole[];
    onUserDelete?: (userId: string | null | undefined) => void;
}) => {
    const [selectedRole, setSelectedRole] = useState(user.roleId);
    const [initialRole, setInitialRole] = useState(user.roleId);

    const onRoleChange = ({ target }: { target: HTMLSelectElement }) => {
        setSelectedRole(Number(target.value));
    };

    const onRoleSave = (userId: string | null | undefined, newRoleId: number) => {
        if (userId) {
            request(`/api/users/${userId}`, 'PATCH', { roleId: newRoleId }).then(
                () => {
                    setInitialRole(newRoleId);
                },
            );
        }
    };

    const isSaveButtonDisabled = selectedRole === initialRole;

    return (
        <div className={className}>
            <UsersTableRow>
                <div className="login-column">{user.login}</div>
                <div className="reg-date-column">{dateFormated(user.createdAt)}</div>
                <select
                    className="role-column"
                    value={selectedRole}
                    onChange={onRoleChange}
                >
                    {roles.map((role) => (
                        <option key={role.id} value={role.id}>
                            {role.name}
                        </option>
                    ))}
                </select>
                <Button
                    color={PROJECT_COLORS.blue}
                    height="24px"
                    bordercolor={PROJECT_COLORS.white}
                    boxshadow="none"
                    width="24px"
                    margin="2px"
                    disabled={isSaveButtonDisabled}
                    onClick={() => {
                        onRoleSave(user.id, selectedRole);
                    }}
                >
                    <IconMui>save</IconMui>
                </Button>
                <Button
                    color={PROJECT_COLORS.blue}
                    height="24px"
                    bordercolor={PROJECT_COLORS.white}
                    boxshadow="none"
                    width="24px"
                    margin="2px"
                    onClick={() => {
                        onUserDelete?.(user.id);
                    }}
                >
                    <IconMui>delete_outline</IconMui>
                </Button>
            </UsersTableRow>
        </div>
    );
};

export const UsersRowData = styled(UsersRowDataContainer)``;
