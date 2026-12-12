import {io} from "socket.io-cleint";

const socket = io('http://localhost:5000')

export default socket;