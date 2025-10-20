import React from 'react';



const TableHeader = () => { // agregamos el campo accion
  return (
    <thead>
      <tr>
        <th>#</th>
        <th>Nombre</th>
        <th>Trabajo</th>
        <th>Accion</th>
      </tr>
    </thead>
  );
};
const TableBody = (props) => {
  const xd = props.characterData.map((character, index) => {
    return (
      <tr key={index}>
        <td>{index + 1}</td>
        <td>{character.name}</td>
        <td>{character.job}</td>
        <td>
          <button onClick={() => props.removeCharacter(index)}>Eliminar</button>
        </td>
      </tr>
    );
  });
  return <tbody>{xd}</tbody>;
};

class Table extends React.Component {
  render() {
    const { characterData, removeCharacter } = this.props; // accedemos a la prop

    return (
      <table
        border="1"
        style={{
          borderCollapse: 'collapse',
          width: '60%',
          margin: '20px auto',
          textAlign: 'center'
        }}
      >
        <TableHeader />
        {/*usamos la prop hacia TableBody */}
        <TableBody characterData={characterData}
          removeCharacter={removeCharacter} 
          />
      </table>
    );
  }
}
export default Table;
