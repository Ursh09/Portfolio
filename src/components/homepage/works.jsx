import React from "react";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";

import "./styles/works.css";

const Works = () => {
	return (
		<div className="works">
			<Card
				icon={faBriefcase}
				title="Work"
				body={
					<div className="works-body">
						<div className="work">
							<img
								src="./it_idol_technologies_logo.jpeg"
								alt="facebook"
								className="work-image"
							/>
							<div className="work-title">IT Idol Technologies</div>
							<div className="work-subtitle">
								Software Engineer
							</div>
							<div className="work-duration">DEC 2023 - Present</div>
						</div>

						<div className="work">
							<img
								src="./it_idol_technologies_logo.jpeg"
								alt="twitter"
								className="work-image"
							/>
							<div className="work-title">IT Idol Technologies</div>
							<div className="work-subtitle">
								Associate Software Engineer
							</div>
							<div className="work-duration">DEC 2022 - NOV 2023</div>
						</div>
					</div>
				}
			/>
		</div>
	);
};

export default Works;
