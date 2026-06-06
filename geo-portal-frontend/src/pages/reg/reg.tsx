import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { PROJECT_COLORS, ROLE } from '../../constants/constants';
import { AuthFormError, Button, H2, Input } from '../../components';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../../actions';
import { request } from '../../utiles';
import { selectUser } from '../../selectors';

const regSchema = yup.object().shape({
    login: yup
        .string()
        .required('Укажите логин')
        .matches(
            /^[A-Za-z\d@$!%*?&.]*$/,
            'Логин может состоять из букв чисел и специальных символов (@$!%*?&.)',
        )
        .min(5, 'Логин должен содержать минимум 5 символов')
        .max(50, 'Логин не должен превышать 50 символов'),
    password: yup
        .string()
        .required('Введите пароль')
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]*$/,
            'Пароль должен содержать строчную букву, заглавную букву, цифру и специальный символ (@$!%*?&)',
        )
        .min(8, 'Пароль должен содержать минимум 8 символов')
        .max(100, 'Пароль не должен превышать 100 символов'),
    passcheck: yup
        .string()
        .required('Повторите пароль')
        .oneOf([yup.ref('password')], 'Пароли не совпадают'),
});

const AuthContainer = ({ className }: { className?: string }) => {
    const [serverError, setServerError] = useState<string>();
    const userStoreData = useSelector(selectUser);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        mode: 'all',
        defaultValues: {
            login: '',
            password: '',
        },
        resolver: yupResolver(regSchema),
    });

    const dispatch = useDispatch();

    const onSubmit = async ({
        login,
        password,
    }: {
        login: string;
        password: string;
    }) => {
        const userServerData = await request('/api/register', 'POST', {
            login,
            password,
        });

        if (userServerData.error) {
            setServerError(userServerData.error);
        }
        if (userServerData.user) {
            dispatch(setUser(userServerData.user));
            setServerError(userServerData.error);
            sessionStorage.setItem('userData', JSON.stringify(userServerData.user));
        }
    };

    const errorMessage =
        errors?.login?.message ||
        errors?.password?.message ||
        errors?.passcheck?.message ||
        serverError;

    if (userStoreData.roleId !== ROLE.GUEST) {
        return <Navigate to="/" />;
    }

    return (
        <div className={className}>
            <H2>Регистрация</H2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input type="text" placeholder="Логин..." {...register('login')} />
                <Input
                    type="password"
                    placeholder="Пароль..."
                    {...register('password')}
                />
                <Input
                    type="password"
                    placeholder="Повтор пароля..."
                    {...register('passcheck')}
                />
                <Button type="submit" color={PROJECT_COLORS.black} opacity="1">
                    Авторизоваться
                </Button>
            </form>
            {errorMessage && <AuthFormError>{errorMessage}</AuthFormError>}
        </div>
    );
};

export const Reg = styled(AuthContainer)`
    width: 360px;
    height: 360px;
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
    & > form {
        width: 300px;
        height: 200px;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
    }
    & > form > div {
        height: 40px;
        text-align: center;
        align-content: center;
    }
`;
