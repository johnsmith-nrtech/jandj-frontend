/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { createPortal } from "react-dom";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
// import { equals } from 'ramda';

const equals = (a, b) => {
  if (a === b) {
    return true;
  }

  if (typeof a !== "object" || typeof b !== "object") {
    return false;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!keysB.includes(key) || !deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
};

const Mask = (props) => (
  <div
    {...props}
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 9999,
    }}
  />
);

const StyledSortableItem = ({
  isDragging,
  transform,
  transition,
  setNodeRef,
  attributes,
  listeners,
  id,
}) => {
  const style = {
    position: "relative",
    display: "block",
    zIndex: isDragging ? 1 : undefined,
    transform: CSS.Translate.toString(transform),
    transition,
  };
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState(null);
  const [text, setText] = useState("");

  //   function handleOpenClick({ currentTarget }) {
  //     const { bottom, left } = currentTarget.getBoundingClientRect();

  //     setPosition({ top: bottom, left });
  //     setIsOpen(true);
  //   }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {/* <Chip clickable onClick={handleOpenClick} label={id} size="small" /> */}
      {/* <div clickable onClick={handleOpenClick} >{id}</div> */}
      {isDragging && createPortal(<Mask />, document.body)}
      {
        <input
          type="text"
          value={id}
          onChange={(e) => setText(e.target.value)}
        />
      }
    </div>
  );
};

const MemoizedSortableItem = React.memo(
  StyledSortableItem,
  (prevProps, nextProps) =>
    equals(prevProps.id, nextProps.id) &&
    equals(prevProps.isDragging, nextProps.isDragging) &&
    equals(prevProps.transition, nextProps.transition) &&
    equals(prevProps.transform, nextProps.transform)
);

export function InputSortable(props) {
  const {
    attributes,
    isDragging,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: props.id });

  if (props.id === "hello") {
    console.log(transform, transition);
  }

  return (
    <MemoizedSortableItem
      isDragging={isDragging}
      transform={transform}
      transition={transition}
      setNodeRef={setNodeRef}
      attributes={attributes}
      listeners={listeners}
      id={props.id}
    />
  );
}
