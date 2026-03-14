import {useState} from 'react'

import {
  AppContainer,
  CardContainer,
  Heading,
  InputContainer,
  Input,
  Button,
  Text,
} from './styledComponents'

const EditableTextInput = () => {
  const [text, setText] = useState('')
  const [isEditing, setIsEditing] = useState(true)

  const onChangeText = event => {
    setText(event.target.value)
  }

  const onSaveText = () => {
    setIsEditing(false)
  }

  const onEditText = () => {
    setIsEditing(true)
  }

  return (
    <AppContainer>
      <CardContainer>
        <Heading>Editable Text Input</Heading>

        {isEditing ? (
          <InputContainer>
            <Input type="text" value={text} onChange={onChangeText} />

            <Button onClick={onSaveText}>Save</Button>
          </InputContainer>
        ) : (
          <InputContainer>
            <Text>{text}</Text>

            <Button onClick={onEditText}>Edit</Button>
          </InputContainer>
        )}
      </CardContainer>
    </AppContainer>
  )
}

export default EditableTextInput
