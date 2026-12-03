import { NavLink } from 'react-router';
import {
    Building2,
    GraduationCap,
    Lock,
    Mail,
    MapPin
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import FormField from '@components/ui/FormField';
import { cn } from '@libs/utils';
import { input } from '@libs/style';
import AuthLayout from '@components/layout/AuthLayout';
import SubmitButton from '@components/ui/SubmitButton';
import useFormSubmit from '@hooks/useFormSubmit';
import { registerEstablishment } from '@services/authService';
import FormAlert from '@components/ui/FormAlert';

type Field = {
    id: string;
    label: string;
    type: string;
    placeholder: string;
    icon: LucideIcon;
    autoComplete: string;
};

const fields: Field[] = [
    { id: 'name', label: "Nom de l'etablissement", type: 'text', placeholder: 'Universite de Douala', icon: Building2, autoComplete: 'organization' },
    { id: 'city', label: 'Ville / quartier', type: 'text', placeholder: 'Douala, Bonaberi', icon: MapPin, autoComplete: 'address-levels' },
    { id: 'email', label: 'Email de contact', type: 'email', placeholder: 'contact@etablissement.cm', icon: Mail, autoComplete: 'off' },
    { id:'password', label: 'Mot de passe', type: 'password', placeholder: '8 caracteres minimum', icon: Lock, autoComplete: 'new-password' }
];

const RegistrationPage = () => {
    const { loading, error, message, onSubmit } = useFormSubmit((values) => 
        registerEstablishment({
            name: values.name,
            type: values.type,
            city: values.city,
            password: values.password
        })
    );
    return (
        <AuthLayout
            title="Creer un compte"
            description="Premiere etape : creez le compte de votre etablissement."
            footer={
                <>
                    Deja inscrit ?{" "}
                    <NavLink
                        to="/connexion"
                        className="font-medium text-accent hover:underline"
                    >
                        Se connecter
                    </NavLink>
                </>
            }
        >
            {message ? (
                <div className="space-y-5">
                    <FormAlert message={message} tone="success" />
                    <NavLink to="/" className="text-sm font-medium text-primary hover:underline">Retour a l'acceuil</NavLink>
                </div>
            ) : (
                <form className="mt-8 space-y-5">
                    {/* Type of school */}
                    <FormField label="Type d'etablissement" htmlFor="type" icon={GraduationCap}>
                        <select id="type" name="type" defaultValue="" className={cn(input, "appearance-none")}>
                            <option value="" disabled>Choisir un type</option>
                            <option value="school">Ecole / College / Lycee</option>
                            <option value="university">Universite / Institut superieur</option>
                        </select>
                    </FormField>

                    {/* field text generated from select-option */}
                    {fields.map(({ id, label, type, placeholder, icon, autoComplete }) => (
                        <FormField key={id} label={label} htmlFor={id} icon={icon}>
                            <input id={id} name={type} minLength={id === "password" ? 8 : undefined} placeholder={placeholder} autoComplete={autoComplete} className={input} required />
                        </FormField>
                    ))}
                    <FormAlert message={error} />
                    <SubmitButton loading={loading}>Creer le compte de l'etablissement</SubmitButton>
                </form>
            )}
        </AuthLayout>
    );
};

export default RegistrationPage;
