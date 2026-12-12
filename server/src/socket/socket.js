let io;

export const initialSocket  = (socketIo) =>{
    io = socketIo;
};

export const getIo = () =>{
    if(!io){
        throw new Error("Socket.Io not initialzed")
    }
    return io;
}