import { useState } from 'react';
import { MapContent, SideBar } from './components';
import styled from 'styled-components';

const MainContainer = ({ className }: { className?: string }) => {
    const [isSideBarOpen, setIsSideBarOpen] = useState(false);
    return (
        <div className={className}>
            {isSideBarOpen && <SideBar></SideBar>}
            <MapContent onToggleSideBar={() => setIsSideBarOpen(!isSideBarOpen)}>
                {isSideBarOpen ? 'close' : 'menu'}
            </MapContent>
        </div>
    );
};

export const Main = styled(MainContainer)`
    display: flex;
    width: 100%;
    height: 100%;
`;
