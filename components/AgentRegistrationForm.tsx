import React, { useState } from 'react';
import { DESTINATION_SPECIALTIES } from '../constants';

const AgentRegistrationForm: React.FC = () => {
    const [formData, setFormData] = useState({
        cpfCnpj: '',
        name: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [profilePicture, setProfilePicture] = useState<File | null>(null);
    const [certifications, setCertifications] = useState<File[]>([]);
    const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, files } = e.target;
        if (name === 'profilePicture' && files) {
            setProfilePicture(files[0]);
        } else if (name === 'certifications' && files) {
            setCertifications(Array.from(files));
        }
    };

    const handleSpecialtyChange = (specialty: string) => {
        setSelectedSpecialties(prev =>
            prev.includes(specialty)
                ? prev.filter(s => s !== specialty)
                : [...prev, specialty]
        );
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.cpfCnpj) newErrors.cpfCnpj = 'CPF/CNPJ é obrigatório.';
        if (!formData.name) newErrors.name = 'Nome completo é obrigatório.';
        if (!formData.phone) newErrors.phone = 'Número de telefone é obrigatório.';
        if (!formData.email) {
            newErrors.email = 'E-mail é obrigatório.';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Formato de e-mail inválido.';
        }
        if (!formData.password) newErrors.password = 'Senha é obrigatória.';
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'As senhas não coincidem.';
        }
        if (!profilePicture) newErrors.profilePicture = 'A foto de perfil é obrigatória.';
        if (selectedSpecialties.length < 3) {
            newErrors.specialties = 'Selecione pelo menos 3 especialidades.';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log('Form Submitted Successfully:', {
                ...formData,
                profilePicture: profilePicture?.name,
                certifications: certifications.map(c => c.name),
                selectedSpecialties,
            });
            alert('Cadastro enviado com sucesso! (Veja os dados no console)');
        } else {
            console.log('Validation Failed:', errors);
        }
    };
    
    const FormRow = ({ children }: { children: React.ReactNode }) => <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">{children}</div>;
    const InputField = ({ name, label, type = 'text', required = false, error, children }: { name: string, label: string, type?: string, required?: boolean, error?: string, children?: React.ReactNode }) => (
        <div className="flex flex-col">
            <label htmlFor={name} className="font-medium text-sm text-text-main dark:text-gray-300 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {children}
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto bg-white dark:bg-background-dark p-8 rounded-xl border border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-bold text-center text-text-main dark:text-white mb-2">Cadastre-se como Agente</h2>
            <p className="text-center text-text-secondary dark:text-gray-400 mb-8">Preencha o formulário abaixo para começar a receber propostas.</p>
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
                
                {/* Personal Details */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold border-b pb-2 border-gray-200 dark:border-gray-700">Detalhes Pessoais</h3>
                    <FormRow>
                        <InputField name="cpfCnpj" label="CPF/CNPJ" required error={errors.cpfCnpj}>
                            <input id="cpfCnpj" name="cpfCnpj" type="text" onChange={handleInputChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600" />
                        </InputField>
                        <InputField name="name" label="Nome Completo" required error={errors.name}>
                            <input id="name" name="name" type="text" onChange={handleInputChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600" />
                        </InputField>
                    </FormRow>
                    <FormRow>
                         <InputField name="phone" label="Telefone" required error={errors.phone}>
                            <input id="phone" name="phone" type="tel" onChange={handleInputChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600" />
                        </InputField>
                    </FormRow>
                </div>

                {/* Account Credentials */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold border-b pb-2 border-gray-200 dark:border-gray-700">Credenciais da Conta</h3>
                     <InputField name="email" label="E-mail" type="email" required error={errors.email}>
                        <input id="email" name="email" type="email" onChange={handleInputChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600" />
                    </InputField>
                    <FormRow>
                        <InputField name="password" label="Senha" type="password" required error={errors.password}>
                             <input id="password" name="password" type="password" onChange={handleInputChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600" />
                        </InputField>
                        <InputField name="confirmPassword" label="Confirmar Senha" type="password" required error={errors.confirmPassword}>
                            <input id="confirmPassword" name="confirmPassword" type="password" onChange={handleInputChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600" />
                        </InputField>
                    </FormRow>
                </div>
                
                {/* Agent Profile */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold border-b pb-2 border-gray-200 dark:border-gray-700">Perfil de Agente</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField name="profilePicture" label="Foto de Perfil" required error={errors.profilePicture}>
                             <input id="profilePicture" name="profilePicture" type="file" accept="image/*" onChange={handleFileChange} className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-secondary/10 file:text-secondary hover:file:bg-secondary/20"/>
                             {profilePicture && <span className="text-xs mt-1 text-gray-500">{profilePicture.name}</span>}
                        </InputField>
                        <InputField name="certifications" label="Certificações (Opcional)" error={errors.certifications}>
                            <input id="certifications" name="certifications" type="file" multiple onChange={handleFileChange} className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-secondary/10 file:text-secondary hover:file:bg-secondary/20"/>
                            {certifications.length > 0 && <span className="text-xs mt-1 text-gray-500">{certifications.length} arquivo(s) selecionado(s)</span>}
                        </InputField>
                    </div>

                    <InputField name="specialties" label="Especialidades de Destino" required error={errors.specialties}>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-2 p-4 border rounded-md dark:border-gray-600">
                            {DESTINATION_SPECIALTIES.map(spec => (
                                <label key={spec} className="flex items-center space-x-2 text-sm cursor-pointer">
                                    <input type="checkbox" checked={selectedSpecialties.includes(spec)} onChange={() => handleSpecialtyChange(spec)} className="rounded text-secondary focus:ring-secondary" />
                                    <span>{spec}</span>
                                </label>
                            ))}
                        </div>
                    </InputField>
                </div>
                
                <div className="text-center pt-4">
                     <button type="submit" className="w-full md:w-auto flex min-w-[200px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-[54px] px-6 bg-secondary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-secondary/90 transition-colors mx-auto">
                        <span className="truncate">Finalizar Cadastro</span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AgentRegistrationForm;
