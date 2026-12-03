import { NavLink, useNavigate } from 'react-router';
import { Lock, Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AuthLayout from '@components/layout/AuthLayout';
import FormField from '@components/ui/FormField';
import { cn } from '@libs/utils';
import { input } from '@libs/style';
import { Button, buttonVariants } from "@components/ui/Button";
import FormAlert from '@/components/ui/FormAlert';
import SubmitButton from '@/components/ui/SubmitButton';
import useFormSubmit from '@/hooks/useFormSubmit';
import useAuthStore from '@/stores/useAuthStore';
import { loginRequest } from '@/services/authService';
import { getHomePath } from '@/libs/auth';

type Field = {
    id: string;
    label: string;
    type: string;
    placeholder: string;
    icon: LucideIcon;
    autoComplete: string;
};

// connection fields : rendered by map
const fields: Field[] = [
    { id: 'email', label: 'Adresse email', type: 'email', placeholder: 'vous@exemple.cm', icon: Mail, autoComplete: 'false' },
    { id: 'password', label: 'Mot de passe', type: 'password', placeholder: 'Votre mot de passe', icon: Lock, autoComplete: 'current-password' }
];

// connection page for schools and lecturers
const LoginPage = () => {
    const navigate = useNavigate();
    const login = useAuthStore((s) => s.login); // save token + user

    const { loading, error, onSubmit } = useFormSubmit(async (values) => {
        const { token, user } = await loginRequest({ email: values.email, password: values.password }); // API call
        login(token, user); // store the session
        navigate(getHomePath(user), { replace: true }); // go to the space matching the role
    });

    return (
        <AuthLayout
            title="Connexion"
            description="Acceder a votre espace pour consulter, emprunter ou gerer vos livres."
            footer={
                <>
                    Pas encore de compte ?{" "}
                    <NavLink
                        to="/inscription"
                        className="font-medium text-accent hover:underline"
                    >
                        Enregister mon etablissement
                    </NavLink>
                </>
            }
        >
            <form className="space-y-5" onSubmit={onSubmit}>
                {fields.map(({ id, label, type, placeholder, icon, autoComplete }) => (
                    <FormField key={id} label={label} htmlFor={id} icon={icon}>
                        <input id={id} name={id} type={type} placeholder={placeholder} autoComplete={autoComplete} className={input} required />
                    </FormField>
                ))}
                <FormAlert message={error} />
                <SubmitButton loading={loading}>Se connecter</SubmitButton>
            </form>
        </AuthLayout>
    );
};

export default LoginPage;
