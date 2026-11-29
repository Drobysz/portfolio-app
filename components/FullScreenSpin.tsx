import { CircularProgress } from '@mui/material';

export function FullScreenSpin(){
    return(
        <div className="h-full flex justify-center items-center">
            <CircularProgress 
                size="30px"
            />
        </div>
    );
};
