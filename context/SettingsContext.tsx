import * as React from 'react';
import { Settings, SettingsContextType } from '../types';
import * as api from '../services/apiService';
import { toast } from 'sonner';

const SettingsContext = React.createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [settings, setSettings] = React.useState<Settings | null>(null);
    const [isSettingsLoading, setIsSettingsLoading] = React.useState<boolean>(true);

    React.useEffect(() => {
        const fetchSettings = async () => {
            setIsSettingsLoading(true);
            try {
                const fetchedSettings = await api.getSettings();
                setSettings(fetchedSettings);
            } catch (error) {
                console.error("Failed to fetch settings", error);
                toast.error("Could not load site settings.");
            } finally {
                setIsSettingsLoading(false);
            }
        };
        fetchSettings();
    }, []);
    
    const updateSettings = React.useCallback(async (newSettingsData: Partial<Settings>) => {
        setIsSettingsLoading(true);
        try {
            const updated = await api.updateSettings(newSettingsData);
            setSettings(updated);
            toast.success("Settings updated successfully!");
        } catch (error) {
            toast.error("Failed to update settings.");
        } finally {
            setIsSettingsLoading(false);
        }
    }, []);

    return (
        <SettingsContext.Provider value={{ settings, updateSettings, isSettingsLoading }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = React.useContext(SettingsContext);
    if (context === undefined) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};
