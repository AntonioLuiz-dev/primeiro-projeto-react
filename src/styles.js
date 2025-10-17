import styled from 'styled-components';
import { FcEmptyTrash, FcCheckmark } from "react-icons/fc";

export const Container = styled.div`
  background: linear-gradient(135deg, #ece9e6 0%, #ffffff 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: start;
  padding-top: 60px;
`;

export const ToDoList = styled.div`
  background: #fff;
  padding: 40px 30px;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 600px;

  h3 {
    color: #999;
    text-align: center;
    margin-top: 40px;
  }

  ul {
    padding: 0;
    margin-top: 40px;
  }
`;

export const Input = styled.input`
  border-radius: 8px;
  border: 1px solid #ccc;
  padding: 12px 16px;
  width: calc(100% - 150px);
  font-size: 16px;
  transition: border 0.2s;

  &:focus {
    outline: none;
    border: 1px solid #8052ec;
    box-shadow: 0 0 0 3px rgba(128, 82, 236, 0.2);
  }
`;

export const Button = styled.button`
  background: #8052ec;
  color: white;
  font-weight: bold;
  font-size: 16px;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  margin-left: 10px;
  transition: background 0.2s;

  &:hover {
    background: #6842c2;
  }

  &:active {
    background: #4f2e9a;
  }
`;

export const ListItem = styled.div`
  background: ${props => props.isFinished ? '#d0f8ce' : '#f4f4f4'};
  border-left: 6px solid ${props => props.isFinished ? '#33cc33' : '#ccc'};
  border-radius: 8px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  transition: all 0.2s ease-in-out;

  li {
    list-style: none;
    flex: 1;
    margin: 0 16px;
    font-size: 16px;
    color: ${props => props.isFinished ? '#666' : '#333'};
    text-decoration: ${props => props.isFinished ? 'line-through' : 'none'};
    transition: color 0.3s;
  }
`;

export const Trash = styled(FcEmptyTrash)`
  cursor: pointer;
  font-size: 22px;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.1);
  }
`;

export const Check = styled(FcCheckmark)`
  cursor: pointer;
  font-size: 22px;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.1);
  }
`;
